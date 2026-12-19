// latest
const shouldLoadDT = new URLSearchParams(window.location.search).has('dev');
console.log('should load devtool?', shouldLoadDT);
if (shouldLoadDT) {
    await import('https://esm.sh/preact@11.3.0/debug');
}
import { h, render, createContext } from 'https://esm.sh/preact@11.3.0';
import { useContext, useState, useReducer, useEffect, useMemo, useCallback, useRef } from 'https://esm.sh/preact@11.3.0/hooks';
import htm from 'https://esm.sh/htm@3.1.1';
const html = htm.bind(h);

export {
    render,
    html,
    createContext,
    useContext,
    useState,
    useReducer,
    useEffect,
    useMemo,
    useCallback,
    useRef,
};
