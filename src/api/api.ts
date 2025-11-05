import axios from "axios";

import { BACKEND_HOST } from "../config/config";

const Api = axios.create({
  baseURL: `${BACKEND_HOST}/`,
});

export default Api;
