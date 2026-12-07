
import { useState } from "react";
import { registerStudent } from "../services/ProblemApi";
import { Button } from "@/components/ui/button";

function Register() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        age: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const studentData = {
            ...form,
            age: Number(form.age)
        };

        try {
            const response = await registerStudent(studentData);
            alert(response.message);

            setForm({
                name: "",
                email: "",
                department: "",
                age: "",
                password: ""
            });

        }
        catch (error) {
            console.error("Error in registration", error);
            alert(error.message);
        }
    };

    return (
        <div className='w-full min-h-screen bg-slate-100 p-6 md:p-10'>

            <div className='w-full'>

                <div className='mb-8'>
                    <h1 className='text-3xl font-extrabold text-slate-900'>
                        CodeQuest Registration
                    </h1>

                    <p className='text-gray-500 mt-2'>
                        Register a new student by entering the required details.
                    </p>
                </div>

                <div className='w-full bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-10'>

                    <h2 className='text-xl font-bold text-slate-800 mb-6'>
                        Create Student Account
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>

                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Student Name
                                </label>

                                <input
                                    onChange={handleChange}
                                    value={form.name}
                                    name="name"
                                    type="text"
                                    placeholder="Enter your name"
                                    required
                                    className='w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition'
                                />
                            </div>

                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Email Address
                                </label>

                                <input
                                    onChange={handleChange}
                                    value={form.email}
                                    name="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                    className='w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition'
                                />
                            </div>

                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Department
                                </label>

                                <input
                                    onChange={handleChange}
                                    value={form.department}
                                    name="department"
                                    type="text"
                                    placeholder="Enter your department"
                                    required
                                    className='w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition'
                                />
                            </div>

                            <div>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Age
                                </label>

                                <input
                                    onChange={handleChange}
                                    value={form.age}
                                    name="age"
                                    type="number"
                                    placeholder="Enter your age"
                                    min="18"
                                    max="50"
                                    required
                                    className='w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition'
                                />
                            </div>

                            <div className='md:col-span-2'>
                                <label className='block text-sm font-semibold text-gray-700 mb-2'>
                                    Password
                                </label>

                                <input
                                    onChange={handleChange}
                                    value={form.password}
                                    name="password"
                                    type="password"
                                    placeholder="Create a password"
                                    required
                                    className='w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition'
                                />
                            </div>

                        </div>

                        <div className='mt-7'>
                            <Button
                                variant="default"
                                type="submit"
                                className='w-full md:w-auto px-8 py-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow-md transition'
                            >
                                Register
                            </Button>
                        </div>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default Register;
