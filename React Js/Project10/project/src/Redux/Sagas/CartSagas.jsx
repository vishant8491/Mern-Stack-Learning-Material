import { put, takeEvery } from "redux-saga/effects"
import { CREATE_CART, CREATE_CART_RED, DELETE_CART, DELETE_CART_RED, GET_CART, GET_CART_RED, UPDATE_CART, UPDATE_CART_RED } from "../Constant"
import {createRecord, deleteRecord, getRecord, updateRecord } from "./Services/index"
// import {createMutipartRecord, deleteRecord, getRecord, updateMultipartRecord } from "./Services/index"



function* createSaga(action) {              //Worker Saga
    let response = yield createRecord("cart",action.payload)            // if data has no file field
    // let response = yield createMultipartRecord("cart", action.payload)  // if data has at least 1 file field
    yield put({type: CREATE_CART_RED, payload:response })
}

function* getSaga(action) {                     //Worker Saga
    let response = yield getRecord("cart", action.payload)
    yield put({type:GET_CART_RED, payload: response})
}

function* updateSaga(action) {                  //Watcher Saga
    const response = yield updateRecord("cart", action.payload)          //if data has no file field
    // yield updateMultipartRecord("cart", action.payload) // if data has at least 1 field
    yield put({type:UPDATE_CART_RED, payload: action.payload})

    // // In case of real backend
    // let response = yield updateRecord("cart", action.payload)          //if data has no file field
    // let response = yield updateMultipartRecord("cart", action.payload) // if data has at least 1 field
    // yield put({UPDATE_CART_RED, payload: action.payload})
}

function* deleteSaga(action) {                          //Worker Saga
    yield deleteRecord("cart", action.payload)
    yield put({type:DELETE_CART_RED, payload: action.payload})
}

export default function* CartSagas() {
    yield takeEvery(CREATE_CART, createSaga)        //Watcher Saga
    yield takeEvery(GET_CART, getSaga)              //Watcher Saga
    yield takeEvery(UPDATE_CART, updateSaga)        //Watcher Saga
    yield takeEvery(DELETE_CART, deleteSaga)        //Watcher Saga
}