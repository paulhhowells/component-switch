import { render } from 'preact'
import 'preact/debug';

import { App } from './app.tsx'

import './index.css'

render(<App />, document.getElementById('app')!)
