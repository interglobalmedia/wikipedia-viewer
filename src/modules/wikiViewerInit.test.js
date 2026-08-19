import { describe, it, expect, vi } from 'vitest'
import wikiViewerInit from './wikiViewerInit.js'

describe('wikiViewerInit', () => {
	it('Fetches and renders results on submit', async () => {
		document.body.innerHTML = `<form class="js-search-form">
            <input class="js-search-input" value="cats" />
        </form>
        <section class="js-search-results">
            <p>placeholder</p>
        </section>`

		const fakeData = {
			query: {
				search: [
					{
						pageId: 432,
						title: 'Cats',
						snippet: 'Domesticated Felines',
					},
				],
			},
		}

		const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
			ok: true,
			json: () => Promise.resolve(fakeData),
		})

		wikiViewerInit()

		const form = document.querySelector('.js-search-form')

		form.dispatchEvent(new Event('submit', { cancelable: true }))
		await vi.waitFor(() => {
			expect(document.querySelector('.result-title')).toBeTruthy()
		})
		expect(fetchSpy).toHaveBeenCalledWith(
			`https://en.wikipedia.org/w/api.php?action=query&list=search&prop=info&inprop=url&utf8=&format=json&origin=*&srlimit=500&srsearch=cats`,
		)
		expect(document.querySelector('.result-title').textContent).toContain(
			'Cats',
		)

		fetchSpy.mockRestore()
	})

	it('It should throw an error if a fetch fails', async () => {
		document.body.innerHTML = `<form class="js-search-form">
                <input class="js-search-input" value="cats" />
            </form>
            <section class="js-search-results">
                <p>placeholder</p>
            </section>`

		const fakeData = {
			query: {
				search: [
					{
						pageid: 432,
						title: 'Cats',
						snippet: 'Domesticated Felines',
					},
				],
			},
		}

		const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
			ok: false,
			json: () => Promise.reject(new Error('bad json')),
		})

		const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})

		wikiViewerInit()

		const form = document.querySelector('.js-search-form')

		form.dispatchEvent(new Event('submit', { cancelable: true }))

		await vi.waitFor(() => {
			expect(alertSpy).toHaveBeenCalled()
		})

		expect(fetchSpy).toHaveBeenCalledWith(
			`https://en.wikipedia.org/w/api.php?action=query&list=search&prop=info&inprop=url&utf8=&format=json&origin=*&srlimit=500&srsearch=cats`,
		)
		expect(alertSpy).toHaveBeenCalledWith('Failed to search wikipedia')
		expect(document.querySelector('.result-title')).toBeFalsy()

		fetchSpy.mockRestore()
		alertSpy.mockRestore()
	})
})
