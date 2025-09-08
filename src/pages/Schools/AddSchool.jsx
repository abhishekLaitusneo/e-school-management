// pages/AddSchool.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Input/Input";
import { addSchool, updateSchool } from "../../api/school/school";
import Spinner from "../../components/Spinner/Spinner";

const AddSchool = () => {
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate();
    const [form, setForm] = useState({
        schoolName: "Green Valley International School",
        registrationNumber: "REG2025-011",
        affiliationBoard: "ICSE",
        yearOfEstablishment: "2008",
        schoolType: "Public",
        email: "contact@gvis.org",
        phoneNumber: "9123456780",
        website: "https://www.gvis.org",
        addressLine1: "45 Learning Avenue",
        addressLine2: "Opposite City Stadium",
        city: "Bengaluru",
        state: "Karnataka",
        country: "India",
        pincode: "560076",
        adminName: "Meera Nair",
        adminEmail: "meera.nair@gvis.org",
        adminPhoneNumber: "9988776655",
    });




    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        try {
            setLoading(true)
            const response = addSchool(form)
            console.log(response, "response")
            setLoading(false)
            navigate('/dashboard/schools')
        } catch (error) {
            setLoading(false)
        }
    };


    return (
        <>
            {loading ? (<Spinner size="lg" color="blue" />) : (<div className="">
                <div className="w-full max-w-3xl bg-white rounded-xl ">
                    {/* Header */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-semibold text-gray-800">
                            Add a New School
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Fill in the details below to create a new school record.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left Column */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                School Name
                            </label>
                            <Input
                                name="schoolName"
                                value={form.schoolName}
                                onChange={handleChange}
                                placeholder="Enter school name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Registration Number
                            </label>
                            <Input
                                name="registrationNumber"
                                value={form.registrationNumber}
                                onChange={handleChange}
                                placeholder="Enter registration number"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Affiliation Board
                            </label>
                            <Input
                                name="affiliationBoard"
                                value={form.affiliationBoard}
                                onChange={handleChange}
                                placeholder="e.g. CBSE, ICSE"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Year of Establishment
                            </label>
                            <Input
                                name="yearOfEstablishment"
                                type="number"
                                value={form.yearOfEstablishment}
                                onChange={handleChange}
                                placeholder="2012"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                School Type
                            </label>
                            <Input
                                name="schoolType"
                                value={form.schoolType}
                                onChange={handleChange}
                                placeholder="Private / Government"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Email
                            </label>
                            <Input
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="info@school.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Phone Number
                            </label>
                            <Input
                                name="phoneNumber"
                                value={form.phoneNumber}
                                onChange={handleChange}
                                placeholder="9001122334"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Website
                            </label>
                            <Input
                                name="website"
                                value={form.website}
                                onChange={handleChange}
                                placeholder="https://www.school.com"
                            />
                        </div>

                        {/* Address */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Address Line 1
                            </label>
                            <Input
                                name="addressLine1"
                                value={form.addressLine1}
                                onChange={handleChange}
                                placeholder="Street, Locality"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Address Line 2
                            </label>
                            <Input
                                name="addressLine2"
                                value={form.addressLine2}
                                onChange={handleChange}
                                placeholder="Landmark"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                City
                            </label>
                            <Input
                                name="city"
                                value={form.city}
                                onChange={handleChange}
                                placeholder="Ahmedabad"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                State
                            </label>
                            <Input
                                name="state"
                                value={form.state}
                                onChange={handleChange}
                                placeholder="Gujarat"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Country
                            </label>
                            <Input
                                name="country"
                                value={form.country}
                                onChange={handleChange}
                                placeholder="India"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Pincode
                            </label>
                            <Input
                                name="pincode"
                                value={form.pincode}
                                onChange={handleChange}
                                placeholder="380060"
                            />
                        </div>

                        {/* Admin Info */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Admin Name
                            </label>
                            <Input
                                name="adminName"
                                value={form.adminName}
                                onChange={handleChange}
                                placeholder="Arun Prakash"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Admin Email
                            </label>
                            <Input
                                name="adminEmail"
                                type="email"
                                value={form.adminEmail}
                                onChange={handleChange}
                                placeholder="admin@school.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Admin Phone Number
                            </label>
                            <Input
                                name="adminPhoneNumber"
                                value={form.adminPhoneNumber}
                                onChange={handleChange}
                                placeholder="9877001122"
                            />
                        </div>

                        {/* Buttons */}
                        <div className="md:col-span-2 flex justify-end gap-3 pt-4 border-t border-gray-100">
                            <button
                                type="button"
                                // onClick={() => navigate("/dashboard/schools")}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-5 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition"
                            >
                                Add School
                            </button>
                        </div>
                    </form>
                </div>
            </div>)}
        </>
    );
};

export default AddSchool;
