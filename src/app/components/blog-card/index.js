'use client'
import Link from "next/link";
import Image from "next/image";
import defaultImage from '../../../../public/images/3c2759d770eba98c346b6dda635e9509.jpg'

function BlogCard({ blog }) {
    if (!blog) return null;

    const imageUrl = blog.image
        ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/blogs/${blog.image}`
        : defaultImage;

    return (
        <div className="blog-modern-card border-0 h-100 bg-white" style={{
            transition: 'all 0.3s ease',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            minHeight: '400px'
        }}>
            <div className="card-image-wrapper" style={{ position: 'relative', height: '220px', width: '100%', overflow: 'hidden' }}>
                <Link href={`/blogs/${blog.slug}`}>
                    <Image
                        src={imageUrl}
                        alt={blog.title || "Blog Image"}
                        fill
                        style={{ objectFit: "cover", transition: 'transform 0.5s ease' }}
                        className="blog-card-img"
                        onError={(e) => { e.target.src = "https://via.placeholder.com/600x400?text=Rivaah+Store"; }}
                    />
                </Link>
                <div className="blog-category-badge" style={{ position: 'absolute', top: '10px', right: '10px', background: 'var(--color-primary)', padding: '4px 8px', borderRadius: '4px', fontSize: '9px', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase', color: '#fff', zIndex: 2 }}>
                    {new Date(blog.created_at).toLocaleDateString('en-GB')}
                </div>
            </div>

            <div className="card-body p-4 d-flex flex-column flex-grow-1">
                <Link href={`/blogs/${blog.slug}`} className="text-decoration-none text-dark">
                    <h4 className="card-title fw-bold mb-3" style={{ fontSize: '1.2rem', lineHeight: '1.4', color: 'var(--color-text)', transition: 'color 0.3s ease', minHeight: '3.4rem' }}>
                        {blog.title}
                    </h4>
                </Link>

                <p className="card-text text-muted mb-4" style={{ fontSize: '0.85rem', lineHeight: '1.6', flex: 1 }}>
                    {(() => {
                        const rawDesc = blog.short_description || (blog.description ? blog.description.replace(/<[^>]*>?/gm, '') : 'Explore the latest fashion trends and styling tips at Rivaah.');
                        return rawDesc.length > 100 ? rawDesc.substring(0, 100) + '...' : rawDesc;
                    })()}
                </p>

                <div className="mt-auto pt-3 border-top">
                    <Link href={`/blogs/${blog.slug}`} className="read-more-link d-inline-flex align-items-center font-weight-bold text-decoration-none" style={{ color: 'var(--color-text)', borderBottom: '2px solid var(--color-primary)', paddingBottom: '2px', fontSize: '13px', letterSpacing: '1px', fontWeight: '700' }}>
                        READ MORE <i className="fa fa-arrow-right ms-2" style={{ fontSize: '12px' }}></i>
                    </Link>
                </div>
            </div>

            <style jsx>{`
                .blog-modern-card:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 15px 35px rgba(0,0,0,0.1) !important;
                }
                .blog-modern-card:hover .blog-card-img {
                    transform: scale(1.1);
                }
                .blog-modern-card:hover .card-title {
                    color: var(--color-primary) !important;
                }
                .read-more-link:hover {
                    color: var(--color-primary) !important;
                    border-color: var(--color-text) !important;
                }
            `}</style>
        </div>
    );
}

export default BlogCard;