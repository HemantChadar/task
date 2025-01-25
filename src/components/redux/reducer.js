


const initState = {
    cardDataArray: []
}

export const mainReducer = (state = initState, action) => {

    switch (action.type) {
        case "GET_CARD_DATA":
            return { ...state, cardDataArray: action.payload }
        default: return { state }
    }

}