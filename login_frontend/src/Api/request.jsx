import axios from "axios";

const baseURL = "https://user-login-123x.onrender.com";

const request = async (path = "", method = "POST", data = {}) => {
  try {
    const response = await axios({
      method: method,
      url: baseURL + path,
      data: data,
      headers: {
        "Content-Type": "application/json",
      },
    });

    return response.data;

  } catch (error) {
    console.log(error.response?.data || error.message);
    throw error; // very important
  }
};

export default request;