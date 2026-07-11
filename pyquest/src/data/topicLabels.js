export const TOPIC_LABELS = {
  printing: 'Printing 🖨️',
  comments: 'Comments 💬',
  variables: 'Variables 🔤',
  data_types: 'Data Types 🔢',
  operators: 'Operators ➕',
  input: 'Input 🎤',
  strings: 'Strings 🔤',
  conditionals: 'Conditionals 🔀',
  comparison_operators: 'Comparisons ⚖️',
  type_conversion: 'Type Conversion 🔄',
  loops: 'Loops 🔁',
  range: 'Range 📏',
  lists: 'Lists 📋',
  list_methods: 'List Methods 🧰',
  dictionaries: 'Dictionaries 📖',
  functions: 'Functions 🧩',
  return_values: 'Return Values ↩️',
  string_methods: 'String Methods 🔤',
  slicing: 'Slicing ✂️',
  error_types: 'Errors ⚠️',
  boolean_logic: 'Boolean Logic ✅',
  len_slicing: 'Len & Slicing 📏',
}

export function getTopicLabel(topic) {
  return TOPIC_LABELS[topic] || topic
}
