import { put, takeEvery } from "redux-saga/effects"
import { CREATE_CHECKOUT, CREATE_CHECKOUT_RED, DELETE_CHECKOUT, DELETE_CHECKOUT_RED, GET_CHECKOUT, GET_CHECKOUT_RED, UPDATE_CHECKOUT, UPDATE_CHECKOUT_RED } from "../Constant"
import {createRecord, deleteRecord, getRecord, updateRecord } from "./Services/index"
// import {createMutipartRecord, deleteRecord, getRecord, updateMultipartRecord } from "./Services/index"



function* createSaga(action) {              //Worker Saga
    let response = yield createRecord("checkout",action.payload)            // if data has no file field
    // let response = yield createMultipartRecord("checkout", action.payload)  // if data has at least 1 file field
    yield put({type: CREATE_CHECKOUT_RED, payload:response })
}

function* getSaga(action) {                     //Worker Saga
    let response = yield getRecord("checkout", action.payload)
    yield put({type:GET_CHECKOUT_RED, payload: response})
}

function* updateSaga(action) {                  //Watcher Saga
    const response = yield updateRecord("checkout", action.payload)          //if data has no file field
    // yield updateMultipartRecord("checkout", action.payload) // if data has at least 1 field
    yield put({type:UPDATE_CHECKOUT_RED, payload: action.payload})

    // // In case of real backend
    // let response = yield updateRecord("checkout", action.payload)          //if data has no file field
    // let response = yield updateMultipartRecord("checkout", action.payload) // if data has at least 1 field
    // yield put({UPDATE_CHECKOUT_RED, payload: action.payload})
}

function* deleteSaga(action) {                          //Worker Saga
    yield deleteRecord("checkout", action.payload)
    yield put({type:DELETE_CHECKOUT_RED, payload: action.payload})
}

export default function* CheckoutSagas() {
    yield takeEvery(CREATE_CHECKOUT, createSaga)        //Watcher Saga
    yield takeEvery(GET_CHECKOUT, getSaga)              //Watcher Saga
    yield takeEvery(UPDATE_CHECKOUT, updateSaga)        //Watcher Saga
    yield takeEvery(DELETE_CHECKOUT, deleteSaga)        //Watcher Saga
}