import { put, takeEvery } from "redux-saga/effects"
import { CREATE_TESTIMONIAL, CREATE_TESTIMONIAL_RED, DELETE_TESTIMONIAL, DELETE_TESTIMONIAL_RED, GET_TESTIMONIAL, GET_TESTIMONIAL_RED, UPDATE_TESTIMONIAL, UPDATE_TESTIMONIAL_RED } from "../Constant"
import {createRecord, deleteRecord, getRecord, updateRecord } from "./Services/index"
// import {createMutipartRecord, deleteRecord, getRecord, updateMultipartRecord } from "./Services/index"



function* createSaga(action) {              //Worker Saga
    let response = yield createRecord("testimonial",action.payload)            // if data has no file field
    // let response = yield createMultipartRecord("testimonial", action.payload)  // if data has at least 1 file field
    yield put({type: CREATE_TESTIMONIAL_RED, payload:response })
}

function* getSaga(action) {                     //Worker Saga
    let response = yield getRecord("testimonial", action.payload)
    yield put({type:GET_TESTIMONIAL_RED, payload: response})
}

function* updateSaga(action) {                  //Watcher Saga
    const response = yield updateRecord("testimonial", action.payload)          //if data has no file field
    // yield updateMultipartRecord("testimonial", action.payload) // if data has at least 1 field
    yield put({type:UPDATE_TESTIMONIAL_RED, payload: action.payload})

    // // In case of real backend
    // let response = yield updateRecord("testimonial", action.payload)          //if data has no file field
    // let response = yield updateMultipartRecord("testimonial", action.payload) // if data has at least 1 field
    // yield put({UPDATE_TESTIMONIAL_RED, payload: action.payload})
}

function* deleteSaga(action) {                          //Worker Saga
    yield deleteRecord("testimonial", action.payload)
    yield put({type:DELETE_TESTIMONIAL_RED, payload: action.payload})
}

export default function* TestimonialSagas() {
    yield takeEvery(CREATE_TESTIMONIAL, createSaga)        //Watcher Saga
    yield takeEvery(GET_TESTIMONIAL, getSaga)              //Watcher Saga
    yield takeEvery(UPDATE_TESTIMONIAL, updateSaga)        //Watcher Saga
    yield takeEvery(DELETE_TESTIMONIAL, deleteSaga)        //Watcher Saga
}