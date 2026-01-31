import Image from "next/image";
import defaultImage from '../../../public/images/605090c59a5cd5e3152e24ff50c00c7d.jpg'
import LoginForm from "../components/login-form";


function Login() {

    return (
        <section className="vh-100" >
            <div className="container py-5 h-100">
                <div className="row d-flex justify-content-center align-items-center h-100">
                    <div className="col col-xl-10">
                        <div className="card FormCard">
                            <div className="row g-0">
                                <div className="col-md-6 col-lg-5 d-none d-md-block">
                                    <Image
                                        className="img-fluid loginFormImage"
                                        src={defaultImage}
                                        alt="default Image"
                                    />
                                </div>
                                <div className="col-md-6 col-lg-7 d-flex align-items-center">
                                    <div className="card-body p-4 p-lg-5 text-black">
                                        <LoginForm />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Login;