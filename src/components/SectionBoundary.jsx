import { Component } from 'react'

// Isolates one section: if it throws, the rest of the website keeps working instead of the whole page going blank.
export default class SectionBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(err) { console.error(`[SectionBoundary] "${this.props.name}" crashed:`, err) }
  render() {
    if (!this.state.failed) return this.props.children
    return <section id={this.props.id} className="px-6 py-20 text-center text-ink/50 text-sm">({this.props.name} could not load — see browser console)</section>
  }
}
