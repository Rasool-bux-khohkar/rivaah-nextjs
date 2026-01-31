import RegisterForm from "../components/register-form";


function Register() {

    return (
        <section className="vh-100">
            <div className="container py-5 h-100">
                <div className="row d-flex justify-content-center align-items-center h-100">
                    <div className="col col-xl-10">
                        <div className="card FormCard">
                            <div className="row g-0">
                                <div className="col-md-12 col-lg-12 d-flex align-items-center">
                                    <div className="card-body p-4 p-lg-5 text-black">
                                        <RegisterForm/>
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

export default Register;