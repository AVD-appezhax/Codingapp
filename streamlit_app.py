"""Streamlit wrapper for the CS with Pip app (Pearson Edexcel GCSE Computer Science 1CP2).

The whole app is one HTML file (dist/standalone.html, built by tools/build_standalone.js). It runs in
the browser: lessons, progress and the Python runner (Pyodide, loaded from cdn.jsdelivr.net). Streamlit
only delivers the page. Progress is saved in the browser; turn on a sync code in Settings to share it
between devices.
"""
import json
import re
from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(page_title="CS with Pip · GCSE 1CP2", page_icon="🐦", layout="wide", initial_sidebar_state="collapsed")

# Use the whole window for the app: hide Streamlit's header, footer and page padding.
st.markdown(
    """<style>
    header[data-testid="stHeader"], footer, #MainMenu, [data-testid="stToolbar"], [data-testid="stDecoration"] {display: none !important;}
    .block-container, [data-testid="stMainBlockContainer"] {padding: 0 !important; max-width: 100% !important;}
    [data-testid="stAppViewContainer"] > .main, section.main {padding: 0 !important;}
    iframe {width: 100% !important; height: 100vh !important; height: 100dvh !important; border: 0; display: block;}
    </style>""",
    unsafe_allow_html=True,
)

html = (Path(__file__).parent / "dist" / "standalone.html").read_text(encoding="utf-8")

# A link made by "Copy link for your other device" ends in ?join=<sync code>: pass the code into the app.
code = st.query_params.get("join", "")
if re.fullmatch(r"[A-Za-z0-9-]{6,80}", code or ""):
    html = html.replace("<head>", "<head><script>window.__JOIN__ = " + json.dumps(code) + ";</script>", 1)

components.html(html, height=900, scrolling=True)
