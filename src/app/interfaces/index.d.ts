import { IRequestUser } from "./requestUser.interface";
declare global {
    namespace Exress{
        interface Request{
            user: IRequestUser
        }
    }
}