import scrollStep from './scrollStep.js'
import { describe, it, expect, vi } from 'vitest'

describe('scrollStep', () => {
	it('calls window.scroll with (0, window.pageYOffset + 100)', () => {
		const scrollSpy = vi
			.spyOn(window, 'scroll')
			.mockImplementation(() => {})
		scrollStep()
		expect(scrollSpy).toHaveBeenCalledWith(0, window.pageYOffset + 100)
		scrollSpy.mockRestore()
	})
})
