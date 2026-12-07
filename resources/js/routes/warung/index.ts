import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
 * @see routes/warung.php:25
 * @route '/warung'
 */
export const beranda = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beranda.url(options),
    method: 'get',
})

beranda.definition = {
    methods: ["get","head"],
    url: '/warung',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/warung.php:25
 * @route '/warung'
 */
beranda.url = (options?: RouteQueryOptions) => {
    return beranda.definition.url + queryParams(options)
}

/**
 * @see routes/warung.php:25
 * @route '/warung'
 */
beranda.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: beranda.url(options),
    method: 'get',
})
/**
 * @see routes/warung.php:25
 * @route '/warung'
 */
beranda.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: beranda.url(options),
    method: 'head',
})

    /**
 * @see routes/warung.php:25
 * @route '/warung'
 */
    const berandaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: beranda.url(options),
        method: 'get',
    })

            /**
 * @see routes/warung.php:25
 * @route '/warung'
 */
        berandaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: beranda.url(options),
            method: 'get',
        })
            /**
 * @see routes/warung.php:25
 * @route '/warung'
 */
        berandaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: beranda.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    beranda.form = berandaForm
/**
 * @see routes/warung.php:34
 * @route '/warung/pesanan'
 */
export const pesanan = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pesanan.url(options),
    method: 'get',
})

pesanan.definition = {
    methods: ["get","head"],
    url: '/warung/pesanan',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/warung.php:34
 * @route '/warung/pesanan'
 */
pesanan.url = (options?: RouteQueryOptions) => {
    return pesanan.definition.url + queryParams(options)
}

/**
 * @see routes/warung.php:34
 * @route '/warung/pesanan'
 */
pesanan.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pesanan.url(options),
    method: 'get',
})
/**
 * @see routes/warung.php:34
 * @route '/warung/pesanan'
 */
pesanan.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pesanan.url(options),
    method: 'head',
})

    /**
 * @see routes/warung.php:34
 * @route '/warung/pesanan'
 */
    const pesananForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: pesanan.url(options),
        method: 'get',
    })

            /**
 * @see routes/warung.php:34
 * @route '/warung/pesanan'
 */
        pesananForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pesanan.url(options),
            method: 'get',
        })
            /**
 * @see routes/warung.php:34
 * @route '/warung/pesanan'
 */
        pesananForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pesanan.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    pesanan.form = pesananForm
/**
 * @see routes/warung.php:59
 * @route '/warung/akun'
 */
export const akun = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: akun.url(options),
    method: 'get',
})

akun.definition = {
    methods: ["get","head"],
    url: '/warung/akun',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/warung.php:59
 * @route '/warung/akun'
 */
akun.url = (options?: RouteQueryOptions) => {
    return akun.definition.url + queryParams(options)
}

/**
 * @see routes/warung.php:59
 * @route '/warung/akun'
 */
akun.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: akun.url(options),
    method: 'get',
})
/**
 * @see routes/warung.php:59
 * @route '/warung/akun'
 */
akun.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: akun.url(options),
    method: 'head',
})

    /**
 * @see routes/warung.php:59
 * @route '/warung/akun'
 */
    const akunForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: akun.url(options),
        method: 'get',
    })

            /**
 * @see routes/warung.php:59
 * @route '/warung/akun'
 */
        akunForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: akun.url(options),
            method: 'get',
        })
            /**
 * @see routes/warung.php:59
 * @route '/warung/akun'
 */
        akunForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: akun.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    akun.form = akunForm
const warung = {
    beranda: Object.assign(beranda, beranda),
pesanan: Object.assign(pesanan, pesanan),
akun: Object.assign(akun, akun),
}

export default warung