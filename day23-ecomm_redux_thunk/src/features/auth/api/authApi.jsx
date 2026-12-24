import { api } from "../../../config/axiosInstance";

// export const loginUserApi = async (credentials) => {
//   try {
//     let res = await api.post("/auth/login", credentials);
//     localStorage.setItem("accessToken",res.data.accessToken)
//     console.log("login api res-> ", res.data);
//     return res.data;
//   } catch (error) {
//     console.log("error in login api ", error);
//   }
// };

// export const hydrateUser = async () => {
//   const token = localStorage.getItem("accessToken");
//   if (!token) return null;

//   try {
//     const res = await api.get("/auth/me", {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//     return res.data;
//   } catch (error) {
//     throw error;
//   }
// };
