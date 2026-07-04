import { put, takeEvery } from "redux-saga/effects"
import { CREATE_FEATURE, CREATE_FEATURE_RED, DELETE_FEATURE, DELETE_FEATURE_RED, GET_FEATURE, GET_FEATURE_RED, UPDATE_FEATURE, UPDATE_FEATURE_RED } from "../Constant"
import {createRecord, deleteRecord, getRecord, updateRecord } from "./Services/index"
// import {createMutipartRecord, deleteRecord, getRecord, updateMultipartRecord } from "./Services/index"



function* createSaga(action) {              //Worker Saga
    let response = yield createRecord("feature",action.payload)            // if data has no file field
    // let response = yield createMultipartRecord("feature", action.payload)  // if data has at least 1 file field
    yield put({type: CREATE_FEATURE_RED, payload:response })
}

function* getSaga(action) {                     //Worker Saga
    let response = yield getRecord("feature", action.payload)
    yield put({type:GET_FEATURE_RED, payload: response})
}

function* updateSaga(action) {                  //Watcher Saga
    const response = yield updateRecord("feature", action.payload)          //if data has no file field
    // yield updateMultipartRecord("feature", action.payload) // if data has at least 1 field
    yield put({type:UPDATE_FEATURE_RED, payload: action.payload})

    // // In case of real backend
    // let response = yield updateRecord("feature", action.payload)          //if data has no file field
    // let response = yield updateMultipartRecord("feature", action.payload) // if data has at least 1 field
    // yield put({UPDATE_FEATURE_RED, payload: action.payload})
}

function* deleteSaga(action) {                          //Worker Saga
    yield deleteRecord("feature", action.payload)
    yield put({type:DELETE_FEATURE_RED, payload: action.payload})
}

export default function* FeatureSagas() {
    yield takeEvery(CREATE_FEATURE, createSaga)        //Watcher Saga
    yield takeEvery(GET_FEATURE, getSaga)              //Watcher Saga
    yield takeEvery(UPDATE_FEATURE, updateSaga)        //Watcher Saga
    yield takeEvery(DELETE_FEATURE, deleteSaga)        //Watcher Saga
}