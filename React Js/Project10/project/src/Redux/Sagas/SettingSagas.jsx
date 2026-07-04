import { put, takeEvery } from "redux-saga/effects"
import { CREATE_SETTING, CREATE_SETTING_RED, DELETE_SETTING, DELETE_SETTING_RED, GET_SETTING, GET_SETTING_RED, UPDATE_SETTING, UPDATE_SETTING_RED } from "../Constant"
import {createRecord, deleteRecord, getRecord, updateRecord } from "./Services/index"
// import {createMutipartRecord, deleteRecord, getRecord, updateMultipartRecord } from "./Services/index"



function* createSaga(action) {              //Worker Saga
    let response = yield createRecord("setting",action.payload)            // if data has no file field
    // let response = yield createMultipartRecord("setting", action.payload)  // if data has at least 1 file field
    yield put({type: CREATE_SETTING_RED, payload:response })
}

function* getSaga(action) {                     //Worker Saga
    let response = yield getRecord("setting", action.payload)
    yield put({type:GET_SETTING_RED, payload: response})
}

function* updateSaga(action) {                  //Watcher Saga
    const response = yield updateRecord("setting", action.payload)          //if data has no file field
    // yield updateMultipartRecord("setting", action.payload) // if data has at least 1 field
    yield put({type:UPDATE_SETTING_RED, payload: response})

    // // In case of real backend
    // let response = yield updateRecord("setting", action.payload)          //if data has no file field
    // let response = yield updateMultipartRecord("setting", action.payload) // if data has at least 1 field
    // yield put({UPDATE_SETTING_RED, payload: action.payload})
}

function* deleteSaga(action) {                          //Worker Saga
    yield deleteRecord("setting", action.payload)
    yield put({type:DELETE_SETTING_RED, payload: action.payload})
}

export default function* SettingSagas() {
    yield takeEvery(CREATE_SETTING, createSaga)        //Watcher Saga
    yield takeEvery(GET_SETTING, getSaga)              //Watcher Saga
    yield takeEvery(UPDATE_SETTING, updateSaga)        //Watcher Saga
    yield takeEvery(DELETE_SETTING, deleteSaga)        //Watcher Saga
}