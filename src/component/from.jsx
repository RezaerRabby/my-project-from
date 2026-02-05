// import { useState } from "react"
import { useState } from "react"


const From = () => {
    // const [id, setid] = useState("");
    // const [Username,]

    const [id, setId] = useState("");
    const [Username, setUsername] = useState("");
    const [FatherName, setFatherName] = useState("");
    const [MotherName, setMotherName] = useState("");
    const [Email, setEmail] = useState("");
    const [PhoneNumber, setPhoneNumber] = useState("");
    const [RollNumber, setRollNumber] = useState("");
    const [Password, setPassword] = useState("");

    const handleSubmit = () => {
        const mane = {
            id,
            Username,
            FatherName,
            MotherName,
            Email,
            PhoneNumber,
            RollNumber,
            Password
        }
         console.log(mane);
    }


    return (
        // <>
        <div className="bg-gray-200 p-10 flex justify-center gap-12">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-600">
            Registration-Form
        </h1>

        <form id="form" className="space-y-4">

            <input type="text" id="id" value={id}
                placeholder="id"
                onChange={(e) => setId(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            <input type="text" id="username" value={Username}
                placeholder="Username"
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            <input type="text" id="userFatherName" value={FatherName}
                placeholder="User Father Name"
                onChange={(e) => setFatherName(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            <input type="text" id="userMotherName" value={MotherName}
                placeholder="User Mother Name"
                onChange={(e) => setMotherName(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            <input type="text" id="email" value={Email}
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            <input type="text" id="phoneNumber" value={PhoneNumber}
                placeholder="Phone Number"
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            <input type="text" id="rollNumber" value={RollNumber}
                placeholder="Roll Number"
                onChange={(e) => setRollNumber(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            <input type="password" id="password" value={Password}
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"/>

            <button type="submit"
                onClick={ handleSubmit}
                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition" id="button">
                Submit 
            </button>
        </form>
        </div>
             
        </div>
        // </>
    )

}
export default From
