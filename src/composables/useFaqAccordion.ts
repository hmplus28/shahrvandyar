import { ref } from 'vue'

export function useFaqAccordion(initialOpen = 0) {
  const openIndex = ref(initialOpen)

  function toggle(index: number) {
    openIndex.value = openIndex.value === index ? -1 : index
  }

  return {
    openIndex,
    toggle,
  }
}
