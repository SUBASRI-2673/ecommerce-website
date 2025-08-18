import axios from 'axios';
import {parseUrl} from '../utils/path.utils';
export default axios.create({
    baseURL: `${parseUrl()}/api/comrade-api`
})