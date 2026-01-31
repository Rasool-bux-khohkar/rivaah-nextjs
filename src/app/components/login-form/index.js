'use client'

import Image from "next/image";
import defaultImage from '../.../../../../../public/images/logo.png'
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { login } from '../../../redux/slice/authSlice';
import { useRouter } from 'next/navigation';

function LoginForm() {

    const dispatch = useDispatch();
    const router = useRouter();
    const authUser = useSelector((state) => state.auth);
    const [submitting, setSubmitting] = useState(false);
    const [fieldError, setFieldError] = useState(null);


    async function onSubmit(event) {
        event.preventDefault();
        setSubmitting(true);

        try {
            const formData = new FormData(event.target);
            const credentials = {
                email: formData.get('email'),
                password: formData.get('password'),
            };

            dispatch(login(credentials))
                .unwrap()
                .then((result) => {
                    router.push('/cart');
                    setSubmitting(false);
                })
                .catch((error) => {
                    console.log('Login Failed:', error);
                    setFieldError(error.message);
                    setSubmitting(false);
                });
        } catch (error) {
            console.log("ERROR =>", error);
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={onSubmit}>

            <div className="d-flex align-items-center mb-3 pb-1">
                <Image
                    src={defaultImage}
                    alt="default Image"
                />
            </div>

            <h5 className="fw-normal mb-3 pb-3 signInText">Sign into your account</h5>

            <div data-mdb-input-init className="form-outline mb-4">
                <label className="form-label" htmlFor="form2Example17">Email</label>
                <input type="email" name="email" id="form2Example17"
                    className="form-control form-control-lg" required />
            </div>

            <div data-mdb-input-init className="form-outline mb-4">
                <label className="form-label" htmlFor="form2Example27">Password</label>
                <input type="password" name="password" id="form2Example27"
                    className="form-control form-control-lg" required />
            </div>
            {fieldError && <span className="error">{fieldError}</span>}
            <div className="pt-1 mb-4">
                <button data-mdb-button-init data-mdb-ripple-init
                    className="btn btn-dark btn-lg btn-block" type="submit" disabled={submitting}>{submitting ? 'Logging in...' : 'Login'}</button>
            </div>

            <Link className="small text-muted" href="#!">Forgot password?</Link>
            <p className="mb-5 pb-lg-2 textLoginColor">Don't have an account? <Link
                href="register.html" className="textLoginColor">Register here</Link></p>
            <Link href="#!" className="small text-muted">Terms of use.</Link>
            <Link href="#!" className="small text-muted">Privacy policy</Link>
        </form>
    );
}

export default LoginForm;
