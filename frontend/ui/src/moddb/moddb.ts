import { ModDto, ModsClient, StorageClient } from './generated/selene-api';

declare global {
	interface Window {
		/** Is replaced during compilation with the actual value. Only use this as window.DEBUG. */
		DEBUG?: boolean;
		TEST?: boolean;
		/** Is replaced during compilation with the loader version. Only use this as window.SELENE_VERSION. */
		SELENE_VERSION: string;
	}
}

export const apiBaseUrl = globalThis.window && window.DEBUG ? 'https://localhost:7086' : 'https://projectselene.org';

export class ModDB {
	private readonly mods = new ModsClient(apiBaseUrl, { fetch: (...args) => globalThis.fetch(...args) });
	private readonly storage = new StorageClient(apiBaseUrl, { fetch: (...args) => globalThis.fetch(...args) });

	public async modList(): Promise<ModDto[]> {
		if ((document.visibilityState as string) === 'prerender') {
			return [];
		}

		return (await this.mods.getMods()).mods;
	}

	public async download(id: string, version: string) {
		return (await this.storage.downloadArtifact(id, version)).data.stream();
	}
}
