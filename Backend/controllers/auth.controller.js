import { app } from "../config/firebase.js";
import { getAuth } from "firebase-admin/auth";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken"


export const login = async (req, res) => {
  try {
    const { token:firebaseToken } = req.body;

  
    if (!firebaseToken) {
      return res.status(400).json({
        message: "Token not found"
      });
    }

    // Verify Firebase token
    const decoded = await getAuth(app).verifyIdToken(firebaseToken);

    // Find existing user or create new user
    const user = await User.findOneAndUpdate(
      { firebaseUid: decoded.uid },
      {
        $set: {
          name: decoded.name,
          email: decoded.email,
          profilePicture: decoded.picture
        },
        // $setOnInsert: {
        //   firebaseUid: decoded.uid
        // }
        $setOnInsert: {
  firebaseUid: decoded.uid,
  credits: 100
}
      },
      {
        upsert: true,
        new: true,
        runValidators: true
      }
    );

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );  

    // res.cookie("token", token
    //   , {
    //     httpOnly: "true",
    //     secure: false,
    //     sameSite: "strict",
    //     maxAge: 7 * 24 * 60 * 60 * 1000
    //   })

    res.cookie("token", token, {
  httpOnly: true,
  secure: true,
  sameSite: "none",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000
});
    

    return res.status(200).json({
      message: "Login successful",
      user
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
  }
};   


// export const logout = async (req, res) => {
//   try {
//     res.clearCookie("token", {
//       httpOnly: "true",
//       secure: false,
//       sameSite: "strict",
//       maxAge:7*24*60*60*1000
//     })
// return res.status(200).json({message:"logout successfully"})
//   } catch (error) {
//     res.status(500).json({message:`logout error ${error}`})
//   }
// }


// export const me = async (req, res) => {
//   try {
//     const user = req.user
//     return res.status(200).json({
//       user
//     })
    
//   } catch (error) {
//     res.status(500).json({message:`me error ${error}`})

//   }
// }

export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      path: "/"
    });

    return res.status(200).json({
      message: "Logout successful"
    });

  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({
      message: "Logout failed"
    });
  }
};
