'use client'

import { useEffect, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

export default function NavigationEvents() {
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const [loading, setLoading] = useState(false)
    const [finishing, setFinishing] = useState(false)

    useEffect(() => {
        // When pathname or searchParams change, the navigation has "finished"
        setFinishing(true)
        const timer = setTimeout(() => {
            setLoading(false)
            setFinishing(false)
        }, 400)

        return () => clearTimeout(timer)
    }, [pathname, searchParams])

    useEffect(() => {
        if (loading) {
            document.body.classList.add('is-navigating');
        } else {
            document.body.classList.remove('is-navigating');
        }
    }, [loading]);

    useEffect(() => {
        // Expose manual trigger for programmatic navigation
        window.startNavigationProgress = () => {
            setLoading(true);
            setFinishing(false);
        };
    }, []);

    useEffect(() => {
        const handleAnchorClick = (event) => {
            const target = event.target.closest('a')
            if (target && target.href) {
                // Check if it's an internal link
                const href = target.getAttribute('href');
                if (!href || href.startsWith('#') || target.target === '_blank') return;

                const isInternal =
                    target.href.startsWith(window.location.origin) ||
                    target.href.startsWith('/') ||
                    !target.href.includes('://');

                if (isInternal) {
                    setLoading(true)
                    setFinishing(false)
                }
            }
        }

        document.addEventListener('click', handleAnchorClick, { capture: true })
        return () => document.removeEventListener('click', handleAnchorClick, { capture: true })
    }, [])

    return (
        <div
            className={`loading-bar ${loading ? 'active' : ''} ${finishing ? 'finishing' : ''}`}
            style={{ display: (loading || finishing) ? 'block' : 'none' }}
        />
    )
}
