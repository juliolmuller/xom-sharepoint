import axios from 'axios'
import parseDates from './parseDate'
import exposeDeepData from './exposeDeepData'

import type { AxiosResponseTransformer } from 'axios'

const defaultTransformers = axios.defaults.transformResponse as AxiosResponseTransformer[]

const responseTransformers: AxiosResponseTransformer[] = [
  ...defaultTransformers,
  exposeDeepData,
  parseDates,
]

export default responseTransformers
