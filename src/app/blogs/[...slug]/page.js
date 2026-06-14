'use client';
import NewsLetter from "@/app/components/newsletter";
import Link from "next/link";
import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchBlogBySlug } from "@/redux/slice/blogSlice";
import Loader from "@/app/components/Loader";

function BlogDetail() {
    const params = useParams(); // params.slug is an array for [...slug]
    const searchParams = useSearchParams();
    const slug = params.slug && params.slug[0];
    const preview = searchParams.get('preview') === 'true';

    const dispatch = useDispatch();
    const { currentBlog, status } = useSelector((state) => state.blogs);

    useEffect(() => {
        if (slug) {
            dispatch(fetchBlogBySlug({ slug, preview }));
        }
    }, [dispatch, slug, preview]);

    if (status === 'loading') return <Loader />;
    if (!currentBlog) return <div className="container section"><p>Blog not found.</p></div>;

    const imageUrl = currentBlog.image
        ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/images/blogs/${currentBlog.image}`
        : "https://via.placeholder.com/1200x600?text=Rivaah+Store+Journal";

    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="bread-inner">
                                <ul className="bread-list">
                                    <li><Link href="/blogs">Blogs<i className="ti-arrow-right"></i></Link></li>
                                    <li className="active"><Link href="#">{currentBlog.title}</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <section className="blog-single section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 col-12">
                            <div className="blog-single-main">
                                <div className="row">
                                    <div className="col-12">
                                        <div className="image" style={{ position: 'relative', width: '100%', height: '500px' }}>
                                            <Image
                                                src={imageUrl}
                                                fill
                                                style={{ objectFit: 'contain' }}
                                                alt={currentBlog.title}
                                                priority
                                            />
                                        </div>
                                        <div className="blog-detail mt-4">
                                            <h2 className="blog-title">{currentBlog.title}</h2>
                                            <div className="blog-meta">
                                                <span className="author">
                                                    <Link href="#"><i className="fa fa-user"></i>By {currentBlog.author || 'Admin'}</Link>
                                                    <Link href="#"><i className="fa fa-calendar"></i>{new Date(currentBlog.created_at).toLocaleDateString()}</Link>
                                                </span>
                                            </div>
                                            <div className="content" dangerouslySetInnerHTML={{ __html: currentBlog.description }}></div>
                                        </div>
                                        <div className="share-social">
                                            <div className="row">
                                                <div className="col-12">
                                                    <div className="content-tags">
                                                        <h4>Tags:</h4>
                                                        <ul className="tag-inner">
                                                            <li><Link href="#">Fashion</Link></li>
                                                            <li><Link href="#">Lifestyle</Link></li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* <NewsLetter /> */}

        </>
    );
}

export default BlogDetail;