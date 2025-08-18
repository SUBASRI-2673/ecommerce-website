import { sendMessage } from "../utils/message.utils";
import api from "./common.api";
import { User } from "./models/user";


export const InjectInterceptor = async () => {
    const user: User | null = await sendMessage("FETCH_USER_PROFILE") as User | null;
    if (user) {
        api.interceptors.request.use(config => {
            config.headers = config.headers || {};
            config.headers.username = user.username;
            config.headers.firstName = user.firstName;
            config.headers.lastName = user.lastName;
            return Promise.resolve(config);
        });
    }
};
