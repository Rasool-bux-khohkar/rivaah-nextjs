'use client'
import Image from "next/image";
import defaultImage from '../.../../../../../public/images/logo.png'
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { signup } from '../../../redux/slice/authSlice';
import { useRouter } from 'next/navigation';

function RegisterForm() {

    const dispatch = useDispatch();
    const router = useRouter();
    const [submitting, setSubmitting] = useState(false);
    const [fieldError, setFieldError] = useState(null);

    async function onSubmit(event) {
        event.preventDefault();
        setSubmitting(true);

        try {
            const formData = new FormData(event.target);
            const credentials = {
                first_name: formData.get('first_name'),
                last_name: formData.get('last_name'),
                email: formData.get('email'),
                phone_no: formData.get('phone_no'),
                password: formData.get('password'),
                confirm_password: formData.get('confirm_password'),
                terms_agree: formData.get('terms_agree'),
            };

            dispatch(signup(credentials))
                .unwrap()
                .then((result) => {
                    router.push('/cart');
                    setSubmitting(false);
                })
                .catch((error) => {
                    console.log('signup Failed:', error);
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

            <h5 className="fw-normal mb-3 pb-3 signInText">Signup your
                account</h5>

            <div className="registerFormgroupDiv">

                <div data-mdb-input-init className="form-outline mb-4 ">
                    <label className="form-label" for="form2Example17">First Name</label>
                    <input type="text" id="form2Example17" name="first_name"
                        className="form-control form-control-lg" />
                </div>
                <div data-mdb-input-init className="form-outline mb-4">
                    <label className="form-label" for="form2Example17">Last Name</label>
                    <input type="text" id="form2Example17" name="last_name"
                        className="form-control form-control-lg" />
                </div>
            </div>
            <div className="registerFormgroupDiv">
                <div data-mdb-input-init className="form-outline mb-4">
                    <label className="form-label" for="form2Example17">Email</label>
                    <input type="email" id="form2Example17" name="email"
                        className="form-control form-control-lg" />
                </div>
                <div data-mdb-input-init className="form-outline mb-4">
                    <label className="form-label" for="form2Example17">Phone Number</label>
                    <input type="text" id="form2Example17" name="phone_no"
                        className="form-control form-control-lg" />
                </div>
            </div>
            <div className="registerFormgroupDiv">
                <div data-mdb-input-init className="form-outline mb-4">
                    <label className="form-label" for="form2Example27">Password</label>
                    <input type="password" id="form2Example27" name="password"
                        className="form-control form-control-lg" />
                </div>
                <div data-mdb-input-init className="form-outline mb-4">
                    <label className="form-label" for="form2Example27">Confirm password</label>
                    <input type="password" id="form2Example27" name="confirm_password"
                        className="form-control form-control-lg" />
                </div>
            </div>

            {fieldError && <span className="error">{fieldError}</span>}

            <div data-mdb-input-init className="form-outline d-flex mb-4">
                <input className="" type="checkbox" name="terms_agree" value="1" id="registerCheck" checked aria-describedby="registerCheckHelpText" />
                <label className="form-check-label" for="registerCheck">
                    I have read and agree to the terms
                </label>
            </div>
            <div data-mdb-input-init className="form-outline d-flex mb-4">
                <label className="form-check-label" for="registerCheck">
                    Already have account? <Link href="login">Sign In</Link>
                </label>
            </div>

            <div className="registerFormgroupDiv">
                <div className="pt-1 mb-4">
                    <button data-mdb-button-init data-mdb-ripple-init
                        className="btn btn-dark btn-lg btn-block" type="submit">Register</button>
                </div>
            </div>

            <Link href="#!" className="small text-muted">Terms of use.</Link>
            <Link href="#!" className="small text-muted">Privacy policy</Link>
        </form>
    );
}

export default RegisterForm;