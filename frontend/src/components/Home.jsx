import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Modal from './Modal';
import { Node } from './Node';
import {useAuth} from '../context/AuthContext'

const INITIAL_FORM_DATA = {
  email: '',
  password: '',
  username: '',
  repeat_password: '',
};

const INPUT_CLASS =
  'w-full bg-white text-sm text-blue-950 border border-blue-200 rounded-lg px-3.5 py-2.5 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition';

const Home = () => {
  const [tabIdx, setTabIdx] = useState(0);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const {setAccessToken} = useAuth();

  const [modal, setModal] = useState({
    isOpen: false,
    type: 'info',
    title: '',
    message: '',
  });

  const showError = (message, title = 'Error') => {
    setModal({ isOpen: true, type: 'error', title, message });
  };

  const showInfo = (message, title = 'Success') => {
    setModal({ isOpen: true, type: 'info', title, message });
  };

  const closeModal = () => {
    setModal((prev) => ({ ...prev, isOpen: false }));
  };

  const switchTab = (idx) => {
    setFormData(INITIAL_FORM_DATA);
    setTabIdx(idx);
  };

  const changePropValue = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onFormSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      showError('Please enter both your email and password.');
      return;
    }

    if (tabIdx === 1) {
      if (!formData.username.trim()) {
        showError('Please enter your name.');
        return;
      }
      if (formData.password !== formData.repeat_password) {
        showError('Passwords do not match.');
        return;
      }
    }

    setIsSubmitting(true);
    try 
    {
        if (tabIdx === 0) 
        {
            const { email, password } = formData;
            await axios.post('http://localhost:5000/profile/auth/login', 
            {
                email,
                password,
            })
            .then((resp) =>
            {
                const {accessToken} = resp.data;
                setAccessToken(accessToken);
            });
            showInfo('Signed in successfully.', 'Welcome Back');
            navigate('/workflow');
        } 
        else 
        {
            const { email, password, username } = formData;
            await axios.post('http://localhost:5000/profile/auth/register', {
                email,
                password,
                username,
            });
            showInfo('Account created! You can now sign in.', 'Registered');
            switchTab(0);
        }
    }
    catch (err) 
    {
        console.log(err.response);
        
        const msg = err.response?.data?.status || 'Unable to reach the server. Please try again.';
        showError(msg, tabIdx === 0 ? 'Login Failed' : 'Registration Failed');
    } 
    finally 
    {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-white to-blue-50/50 text-blue-950 flex items-center">
      <Modal
        isOpen={modal.isOpen}
        type={modal.type}
        title={modal.title}
        message={modal.message}
        onClose={closeModal}
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Side: Visual IoT Telemetry Node Connected Template Showcase */}
        <section className="lg:col-span-7 xl:col-span-8 flex flex-col gap-5 min-w-0">
          <div className="space-y-3">
            <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-blue-600">
              NexusFlow
            </span>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Visual IoT Telemetry &amp; Rule Automation
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Monitor connected devices in real time, route high-frequency metrics to storage, and trigger automated alerts through a visual workflow engine.
            </p>
          </div>

          <Node />
        </section>

        {/* Right Side: Login / Sign Up Card */}
        <section className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
          <div className="w-full max-w-[400px] rounded-2xl bg-white border border-blue-100 shadow-elevated p-6 sm:p-7">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-blue-950">
                {tabIdx === 0 ? 'Sign in to NexusFlow' : 'Create your account'}
              </h2>
              <p className="text-xs text-blue-700/80 mt-1">
                {tabIdx === 0
                  ? 'Access your telemetry canvas and live rule pipelines.'
                  : 'Start building visual IoT telemetry workflows in seconds.'}
              </p>
            </div>

            <div className="flex gap-1.5 p-1 mb-5 bg-blue-50 rounded-xl border border-blue-100">
              <button
                type="button"
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all uppercase tracking-wider cursor-pointer ${
                  tabIdx === 0
                    ? 'bg-white text-blue-900 shadow-sm'
                    : 'text-blue-600 hover:text-blue-900'
                }`}
                onClick={() => switchTab(0)}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all uppercase tracking-wider cursor-pointer ${
                  tabIdx === 1
                    ? 'bg-white text-blue-900 shadow-sm'
                    : 'text-blue-600 hover:text-blue-900'
                }`}
                onClick={() => switchTab(1)}
              >
                Register
              </button>
            </div>

            <form onSubmit={onFormSubmit} method="post" className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wide text-blue-900">
                  Email
                </label>
                <input
                  className={INPUT_CLASS}
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={changePropValue}
                />
              </div>

              {tabIdx === 1 && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-blue-900">
                    Full Name
                  </label>
                  <input
                    className={INPUT_CLASS}
                    name="username"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={formData.username}
                    onChange={changePropValue}
                  />
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wide text-blue-900">
                  Password
                </label>
                <input
                  className={INPUT_CLASS}
                  name="password"
                  type="password"
                  autoComplete={tabIdx === 0 ? 'current-password' : 'new-password'}
                  placeholder={tabIdx === 0 ? 'Enter your password' : 'Create a password'}
                  value={formData.password}
                  onChange={changePropValue}
                />
              </div>

              {tabIdx === 1 && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-blue-900">
                    Confirm Password
                  </label>
                  <input
                    className={INPUT_CLASS}
                    name="repeat_password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    value={formData.repeat_password}
                    onChange={changePropValue}
                  />
                </div>
              )}

              <button
                className="mt-1 w-full bg-blue-600 text-white text-sm font-semibold py-2.5 px-4 rounded-lg hover:bg-blue-700 active:bg-blue-800 disabled:opacity-60 shadow-card transition-all cursor-pointer"
                type="submit"
                disabled={isSubmitting}
              >
                {   isSubmitting ? tabIdx === 0 ? 'Signing in...' : 'Creating account...'
                    : tabIdx === 0 ? 'Sign In' : 'Create Account'
                }
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
