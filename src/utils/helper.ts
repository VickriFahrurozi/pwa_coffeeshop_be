type returnData = {
    status: number,
    data: unknown,
    message: string,
    isNeedPagination?: Boolean,
    dataPagination?:dataPagination
}

type dataPagination = {
    currentPage: number,
    nextPage: Boolean,
    pageCount: number,
    perPage: number,
    prevPage: Boolean,
    totalCount:number
}
export const DataConverter = ({ status, data, message, isNeedPagination = false , dataPagination}: returnData) => {
    let Pagination : Partial<dataPagination> = {}
    if (isNeedPagination) {
        
    }
    let results = {
        data: data,
        meta: {
            status: status,
            message: message ,
            isSuccess : Boolean(status)
        }
    }
    return results
}