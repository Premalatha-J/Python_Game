import basicMultipleChoice from '../data/basic-multiple_choice.json'
import basicType from '../data/basic-type.json'
import intermediateMultipleChoice from '../data/intermediate-multiple_choice.json'
import intermediateType from '../data/intermediate-type.json'

const BANKS = {
  'basic:multiple_choice': basicMultipleChoice,
  'basic:type': basicType,
  'intermediate:multiple_choice': intermediateMultipleChoice,
  'intermediate:type': intermediateType,
}

export function getQuestionBank(category, mode) {
  return BANKS[`${category}:${mode}`] || []
}
