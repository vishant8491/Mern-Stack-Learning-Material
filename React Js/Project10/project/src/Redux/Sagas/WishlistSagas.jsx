import { put, takeEvery } from "redux-saga/effects"
import { CREATE_WISHLIST, CREATE_WISHLIST_RED, DELETE_WISHLIST, DELETE_WISHLIST_RED, GET_WISHLIST, GET_WISHLIST_RED, UPDATE_WISHLIST, UPDATE_WISHLIST_RED } from "../Constant"
import {createRecord, deleteRecord, getRecord, updateRecord } from "./Services/index"
// import {createMutipartRecord, deleteRecord, getRecord, updateMultipartRecord } from "./Services/index"



function* createSaga(action) {              //Worker Saga
    let response = yield createRecord("wishlist",action.payload)            // if data has no file field
    // let response = yield createMultipartRecord("wishlist", action.payload)  // if data has at least 1 file field
    yield put({type: CREATE_WISHLIST_RED, payload:response })
}

function* getSaga(action) {                     //Worker Saga
    let response = yield getRecord("wishlist", action.payload)
    yield put({type:GET_WISHLIST_RED, payload: response})
}

function* updateSaga(action) {                  //Watcher Saga
    const response = yield updateRecord("wishlist", action.payload)          //if data has no file field
    // yield updateMultipartRecord("wishlist", action.payload) // if data has at least 1 field
    yield put({type:UPDATE_WISHLIST_RED, payload: action.payload})

    // // In case of real backend
    // let response = yield updateRecord("wishlist", action.payload)          //if data has no file field
    // let response = yield updateMultipartRecord("wishlist", action.payload) // if data has at least 1 field
    // yield put({UPDATE_WISHLIST_RED, payload: action.payload})
}

function* deleteSaga(action) {                          //Worker Saga
    yield deleteRecord("wishlist", action.payload)
    yield put({type:DELETE_WISHLIST_RED, payload: action.payload})
}

export default function* WishlistSagas() {
    yield takeEvery(CREATE_WISHLIST, createSaga)        //Watcher Saga
    yield takeEvery(GET_WISHLIST, getSaga)              //Watcher Saga
    yield takeEvery(UPDATE_WISHLIST, updateSaga)        //Watcher Saga
    yield takeEvery(DELETE_WISHLIST, deleteSaga)        //Watcher Saga
}