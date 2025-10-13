import axios from 'axios';

export const verifyJWTToken = async (token: string, host: string) => {
    try {
        if (process.env.ENV == 'dev') {
            return true;
        }
        if (token !== null && host !== null) {

            let response;
            let url = process.env.JWT_URL;

            response = await axios.get(url || '', {
                headers: {
                    'Authorization': token,
                    'api-host': host,
                    'Content-Type': 'application/json'
                }
            })

            if (response.status == 200 && response.data.status == 'success') {
                return response;
            } else {
                return ('Not Authorized');
            }
        } else {
            // Don't cache when token or host is null - return directly
            return ('Not Authorized');
        }
    } catch (error: any) {
        console.log(error.message);
        return ('Not Authorized');
    }
}