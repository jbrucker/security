<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useData } from 'vitepress'

const props = defineProps<{ code: string }>()
const svg = ref('')
const { isDark } = useData()

async function render() {
  const mermaid = (await import('mermaid')).default
  mermaid.initialize({
    startOnLoad: false,
    theme: isDark.value ? 'dark' : 'default',
  })
  const id = 'mermaid-' + Math.random().toString(36).slice(2)
  try {
    const result = await mermaid.render(id, decodeURIComponent(props.code))
    svg.value = result.svg
  } catch (e) {
    svg.value = '<pre>Diagram error: ' + String(e) + '</pre>'
  }
}

onMounted(render)
watch(isDark, render)
</script>

<template>
  <div class="mermaid-diagram" v-html="svg" />
</template>

<style>
.mermaid-diagram {
  display: flex;
  justify-content: center;
  margin: 1rem 0;
}
</style>
