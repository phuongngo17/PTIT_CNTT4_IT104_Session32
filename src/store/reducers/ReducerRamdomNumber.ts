const initialRandomNumber = {
    ranDomNumber:[]
}
export const ranDomNumbers: any = (state = initialRandomNumber, action: any) => {
    switch (action.type) {
        case "RANDOMNUMBER":
            return {
                ...state,
                ranDomNumber: [...state.ranDomNumber, action.payload] 
            };
        default:
            return state;
    }
}