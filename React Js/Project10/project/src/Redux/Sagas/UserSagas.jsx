import { put, takeEvery } from "redux-saga/effects"
import { CREATE_USER, CREATE_USER_RED, DELETE_USER, DELETE_USER_RED, GET_USER, GET_USER_RED, UPDATE_USER, UPDATE_USER_RED } from "../Constant"
import {createRecord, deleteRecord, getRecord, updateRecord } from "./Services/index"
// import {createMutipartRecord, deleteRecord, getRecord, updateMultipartRecord } from "./Services/index"



function* createSaga(action) {              //Worker Saga
    let response = yield createRecord("user",action.payload)            // if data has no file field
    // let response = yield createMultipartRecord("user", action.payload)  // if data has at least 1 file field
    yield put({type: CREATE_USER_RED, payload:response })
}

function* getSaga(action) {                     //Worker Saga
    let response = yield getRecord("user", action.payload)
    response = Array.isArray(response) ? response : Array.isArray(response?.value) ? response.value : []
    yield put({type:GET_USER_RED, payload: response})
}

function* updateSaga(action) {                  //Watcher Saga
    const response = yield updateRecord("user", action.payload)          //if data has no file field
    // yield updateMultipartRecord("user", action.payload) // if data has at least 1 field
    yield put({type:UPDATE_USER_RED, payload: action.payload})

    // // In case of real backend
    // let response = yield updateRecord("user", action.payload)          //if data has no file field
    // let response = yield updateMultipartRecord("user", action.payload) // if data has at least 1 field
    // yield put({UPDATE_USER_RED, payload: action.payload})
}

function* deleteSaga(action) {                          //Worker Saga
    yield deleteRecord("user", action.payload)
    yield put({type:DELETE_USER_RED, payload: action.payload})
}

export default function* UserSagas() {
    yield takeEvery(CREATE_USER, createSaga)        //Watcher Saga
    yield takeEvery(GET_USER, getSaga)              //Watcher Saga
    yield takeEvery(UPDATE_USER, updateSaga)        //Watcher Saga
    yield takeEvery(DELETE_USER, deleteSaga)        //Watcher Saga
}