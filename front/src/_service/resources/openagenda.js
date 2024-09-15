import axios from "axios";
import headers from "./headers";

export default axios.create({
    baseURL: `https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/evenements-publics-openagenda`,
    headers
});