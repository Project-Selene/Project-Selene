import pkg from '../package.json' with { type: 'json' };
import { sassPlugin, postcssModules } from 'esbuild-sass-plugin';

/** The loader version. Single source of truth: this package's package.json */
export const version = pkg.version;

/** @type {import('esbuild').BuildOptions} */
export const options = {
	entryPoints: {
		main: './src/index.ts',
		'static/js/worker': './src/worker.ts',
		serviceworker: './src/serviceworker.ts',
		'static/js/prefix': './src/prefix.ts',
	},
	loader: {
		'.html': 'file',
		'.png': 'file',
		'.avif': 'file',
		'.svg': 'file',
		'.json': 'file',
		'.ico': 'file',
		'.txt': 'file',
		'.md': 'file',
	},
	assetNames: '[dir]/[name]',
	outbase: './public/',
	outdir: './build/',
	bundle: true,
	minify: true,
	sourcemap: true,
	logLevel: 'info',
	platform: 'node',
	format: 'esm',
	target: 'es2023',
	plugins: [
		sassPlugin({
			filter: /.module.s?css$/,
			type: 'style',
			transform: postcssModules({}),
		}),
		sassPlugin({
			filter: /.s?css$/,
			type: 'css',
		}),
	],
	define: {
		'window.DEBUG': 'false',
		'window.TEST': 'false',
		'window.SELENE_VERSION': JSON.stringify(version),
		__filename: '"some.js"',
		'process.env.NODE_ENV': '"production"',
	},
};
