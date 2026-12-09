// API địa giới hành chính Việt Nam (bên ngoài, không qua backend của mình).
import axios from "axios";

const PROVINCE_API = "https://provinces.open-api.vn/api";

export const getProvinces = async () => (await axios.get(`${PROVINCE_API}/p/`)).data;

export const getDistricts = async (provinceCode) =>
  (await axios.get(`${PROVINCE_API}/p/${provinceCode}?depth=2`)).data.districts;

export const getWards = async (districtCode) =>
  (await axios.get(`${PROVINCE_API}/d/${districtCode}?depth=2`)).data.wards;
