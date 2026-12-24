import axios from 'axios'

import type { AxiosRequestTransformer } from 'axios'

const defaultTransformers = axios.defaults.transformRequest as AxiosRequestTransformer[]

const requestTransformers: AxiosRequestTransformer[] = [
  ...defaultTransformers,
]

export default requestTransformers
