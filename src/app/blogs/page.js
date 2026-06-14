'use client';
import BannerWithText from "../components/banner/banner-with-text";
import BlogCard from "../components/blog-card";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchBlogs } from "@/redux/slice/blogSlice";
import Loader from "@/app/components/Loader";

function Blogs() {
    const dispatch = useDispatch();
    const { blogs, status } = useSelector((state) => state.blogs);

    // Pagination State (Load More style)
    const [visibleCount, setVisibleCount] = useState(10);

    useEffect(() => {
        dispatch(fetchBlogs());
    }, [dispatch]);

    const loadMore = () => {
        setVisibleCount(prevCount => prevCount + 10);
    };

    const displayBlogs = blogs ? blogs.slice(0, visibleCount) : [];
    const hasMore = blogs ? visibleCount < blogs.length : false;

    return (
        <div className="blogs-page-wrapper" style={{ minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
            <BannerWithText
                title="Fashion Journal"
                description="Explore the latest trends, styling guides, and authentic luxury reviews from the Rivaah editorial team. Your daily dose of style inspiration."
                image="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop"
            />

            <section className="blog-listing-section py-5">
                <div className="container">
                    <div className="section-title-wrapper mb-5 pb-3">
                        <div className="row align-items-end">
                            <div className="col-md-8">
                                <span className="text-uppercase fw-bold mb-2 d-block" style={{ color: 'var(--color-primary)', letterSpacing: '2px', fontSize: '13px' }}>JOURNAL</span>
                                <h2 className="display-5 fw-bold" style={{ color: 'var(--color-text)', fontFamily: 'var(--font-heading)' }}>Blogs</h2>
                            </div>
                        </div>
                        <div className="mt-4" style={{ height: '1px', width: '100%', background: 'linear-gradient(to right, var(--color-primary) 0%, rgba(0,0,0,0) 100%)' }}></div>
                    </div>

                    <div className="row d-flex flex-wrap align-items-stretch" style={{ rowGap: '30px' }}>
                        {status === 'loading' && (
                            <div className="col-12 py-5 text-center" style={{ position: 'relative', minHeight: '400px' }}>
                                <Loader isSection={true} />
                            </div>
                        )}

                        {status === 'succeeded' && displayBlogs && displayBlogs.length > 0 &&
                            displayBlogs.map((blog) => (
                                <div className="col-xxl-3 col-xl-3 col-lg-3 col-md-4 col-sm-6 col-12 mb-4 d-flex align-items-stretch" key={blog.id}>
                                    <BlogCard blog={blog} />
                                </div>
                            ))
                        }

                        {status === 'succeeded' && (!blogs || blogs.length === 0) && (
                            <div className="col-12 text-center py-5">
                                <div className="p-5 border rounded-4 bg-light shadow-sm">
                                    <i className="fa fa-newspaper-o mb-4 text-muted" style={{ fontSize: '4rem', opacity: 0.3 }}></i>
                                    <h3 className="fw-bold mb-3">No Blogs Found</h3>
                                    <p className="lead text-muted mb-4">We're currently preparing new stories for you. Please check back later!</p>
                                    <button className="btn btn-dark px-4" onClick={() => dispatch(fetchBlogs())}>Refresh Feed</button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Load More Button */}
                    {status === 'succeeded' && hasMore && (
                        <div className="mt-5 text-center">
                            <button
                                className="btn btn-dark px-5 py-3 fw-bold rounded-pill shadow-lg border-0"
                                onClick={loadMore}
                                style={{
                                    backgroundColor: 'var(--color-text)',
                                    letterSpacing: '1px',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                LOAD MORE ARTICLES
                            </button>
                        </div>
                    )}
                </div>
            </section>

            <style jsx>{`
                .section-title-wrapper h2 {
                    letter-spacing: -1px;
                }
            `}</style>
        </div>
    );
}

export default Blogs;