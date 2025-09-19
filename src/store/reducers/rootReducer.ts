import { combineReducers } from "redux";
import { reducerCouter } from "./ReducersCounter";
import { reducerStudents } from "./ReducerStudent";
import { reducerProfile } from "./ReducerProfile";
import { reducerListUser } from "./ReducerListUser";
import { ranDomNumbers } from "./ReducerRamdomNumber";
import { reduxChange } from "./ReduxChange";
import { reduxTheme } from "./ReduxTheme";
import { reduxRegister } from "./ReduxRegister";
import { reduxLogin } from "./ReduxLogin";
import { reduxLogins } from "./ReduxLogins";

export const rootReducer = combineReducers({
    counter: reducerCouter,
    students: reducerStudents,
    profiles: reducerProfile,
    listUser: reducerListUser,
    random: ranDomNumbers,
    changecompany: reduxChange,
    theme: reduxTheme,
    register: reduxRegister,
    login: reduxLogin,
    logins: reduxLogins
})