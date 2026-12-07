
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { loginStudent } from "../services/ProblemApi";

function Login() {

    const navigate = useNavigate();

    const [email, SetEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await loginStudent({
                email: email,
                password: password,
            });

            alert(response.message);

            // Navigate to CodeQuest dashboard
            navigate("/");

        } catch (error) {
            console.error("Login error:", error);
            alert(error.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-gray-900 to-slate-800 p-6">

            <form
                onSubmit={handleLogin}
                className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-200"
            >

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-slate-900">
                        Student Login
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Welcome back! Sign in to continue.
                    </p>
                </div>

                <div className="mb-5">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address
                    </label>

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => SetEmail(e.target.value)}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition duration-300"
                    />
                </div>

                <div className="mb-7">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Password
                    </label>

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition duration-300"
                    />
                </div>

                <Button
                    type="submit"
                    className="w-full py-6 rounded-xl text-base font-bold bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-500/30 transition-all duration-300"
                >
                    Login
                </Button>

                <p className="text-center text-sm text-gray-500 mt-6">
                    CodeQuest
                </p>

            </form>

        </div>
    );
}

export default Login;
