import { put, takeEvery } from "redux-saga/effects"
import { CREATE_FAQ, CREATE_FAQ_RED, DELETE_FAQ, DELETE_FAQ_RED, GET_FAQ, GET_FAQ_RED, UPDATE_FAQ, UPDATE_FAQ_RED } from "../Constant"
import {createRecord, deleteRecord, getRecord, updateRecord } from "./Services/index"
// import {createMutipartRecord, deleteRecord, getRecord, updateMultipartRecord } from "./Services/index"



function* createSaga(action) {              //Worker Saga
    let response = yield createRecord("faq",action.payload)            // if data has no file field
    // let response = yield createMultipartRecord("faq", action.payload)  // if data has at least 1 file field
    yield put({type: CREATE_FAQ_RED, payload:response })
}

function* getSaga(action) {                     //Worker Saga
    let response = yield getRecord("faq", action.payload)
    yield put({type:GET_FAQ_RED, payload: response})
}

function* updateSaga(action) {                  //Watcher Saga
    const response = yield updateRecord("faq", action.payload)          //if data has no file field
    // yield updateMultipartRecord("faq", action.payload) // if data has at least 1 field
    yield put({type:UPDATE_FAQ_RED, payload: action.payload})

    // // In case of real backend
    // let response = yield updateRecord("faq", action.payload)          //if data has no file field
    // let response = yield updateMultipartRecord("faq", action.payload) // if data has at least 1 field
    // yield put({UPDATE_FAQ_RED, payload: action.payload})
}

function* deleteSaga(action) {                          //Worker Saga
    yield deleteRecord("faq", action.payload)
    yield put({type:DELETE_FAQ_RED, payload: action.payload})
}

export default function* FaqSagas() {
    yield takeEvery(CREATE_FAQ, createSaga)        //Watcher Saga
    yield takeEvery(GET_FAQ, getSaga)              //Watcher Saga
    yield takeEvery(UPDATE_FAQ, updateSaga)        //Watcher Saga
    yield takeEvery(DELETE_FAQ, deleteSaga)        //Watcher Saga
}