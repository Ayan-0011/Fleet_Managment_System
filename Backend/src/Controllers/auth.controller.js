const usermodel = require("../Model/UserModel")
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


const isLocal = process.env.NODE_ENV === "development";

const cookieOptions = {
    httpOnly: true,
    secure: !isLocal,
    sameSite: isLocal ? "lax" : "none",
    path: "/",
};


const registerUser = async (req, res) => {

    const { name, email, password, phone, role, profileImage } = req.body;

    const existingUser = await usermodel.findOne({ email });

    if (existingUser) {
        return res.status(400).json({
            message: "User alreday existis"
        });
    }

    const HasedPass = await bcrypt.hash(password, 10);

    const user = await usermodel.create({
        name,
        email,
        password: HasedPass,
        phone,
        role,
        profileImage
    })

    res.status(201).json({
        message: "User Create successfull",
        user
    })
}

const loginUser = async (req, res) => {

    const { email, password } = req.body;

    const userdata = await usermodel.findOne({ email });
    //console.log(userdata);


    if (!userdata) {
        return res.status(400).json({
            message: "Invalid Credentials"
        })
    }

    const match = await bcrypt.compare(password, userdata.password);

    if (!match) {
        return res.status(400).json({
            message: "Invalid Credentials"
        })
    }

    const token = jwt.sign({
        id: userdata._id,
        role: userdata.role
    }, process.env.JWT_SECRET, { expiresIn: "1d" })


    res.cookie("token", token, {
        ...cookieOptions,
        maxAge: 24 * 60 * 60 * 1000,
    });

    // password hash frontend ko nahi bhejna
    const safeUser = userdata.toObject();
    delete safeUser.password;

    res.status(200).json({
        message: "Login Successfull",
        userdata: safeUser,
        token
    })

}

const logoutUser = async (req, res) => {
    res.clearCookie("token", cookieOptions);

    res.status(200).json({
        message: "Logout Successful"
    });
};

const getUser = async (req, res) => {

    try {
        const Alluser = await usermodel.find().select("-password");
        res.status(200).json({

            message: "All user is here",
            Alluser
        })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}

const editUser = async (req, res) => {
    try {

        const { id } = req.params
        const user = await usermodel.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            messsage: "User updated successfull",
            user
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}

const deletUser = async (req, res) => {
    try {

        const { id } = req.params;

        const user = await usermodel.findById(id);

        if (!user) {
            return res.status(404).json({
                message: "user not found"
            });
        }

        await usermodel.findByIdAndDelete(id);
        res.status(200).json({
            success: true,
            message: "user deleted successfull"
        })

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        })
    }
}





module.exports = { registerUser, loginUser, logoutUser, getUser, editUser, deletUser }