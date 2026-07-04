import { put, takeEvery } from "redux-saga/effects"
import { CREATE_CONTACT_US, CREATE_CONTACT_US_RED, DELETE_CONTACT_US, DELETE_CONTACT_US_RED, GET_CONTACT_US, GET_CONTACT_US_RED, UPDATE_CONTACT_US, UPDATE_CONTACT_US_RED } from "../Constant"
import {createRecord, deleteRecord, getRecord, updateRecord } from "./Services/index"
// import {createMutipartRecord, deleteRecord, getRecord, updateMultipartRecord } from "./Services/index"



function* createSaga(action) {              //Worker Saga
    let response = yield createRecord("contactus",action.payload)            // if data has no file field
    // let response = yield createMultipartRecord("contactus", action.payload)  // if data has at least 1 file field
    yield put({type: CREATE_CONTACT_US_RED, payload:response })
}

function* getSaga(action) {                     //Worker Saga
    let response = yield getRecord("contactus", action.payload)
    yield put({type:GET_CONTACT_US_RED, payload: response})
}

function* updateSaga(action) {                  //Watcher Saga
    const response = yield updateRecord("contactus", action.payload)          //if data has no file field
    // yield updateMultipartRecord("contactus", action.payload) // if data has at least 1 field
    yield put({type:UPDATE_CONTACT_US_RED, payload: action.payload})

    // // In case of real backend
    // let response = yield updateRecord("contactus", action.payload)          //if data has no file field
    // let response = yield updateMultipartRecord("contactus", action.payload) // if data has at least 1 field
    // yield put({UPDATE_CONTACT_US_RED, payload: action.payload})
}

function* deleteSaga(action) {                          //Worker Saga
    yield deleteRecord("contactus", action.payload)
    yield put({type:DELETE_CONTACT_US_RED, payload: action.payload})
}

export default function* ContactUsSagas() {
    yield takeEvery(CREATE_CONTACT_US, createSaga)        //Watcher Saga
    yield takeEvery(GET_CONTACT_US, getSaga)              //Watcher Saga
    yield takeEvery(UPDATE_CONTACT_US, updateSaga)        //Watcher Saga
    yield takeEvery(DELETE_CONTACT_US, deleteSaga)        //Watcher Saga
}