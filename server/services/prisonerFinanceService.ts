import PrisonerFinanceApiClient from '../data/prisonerFinanceApiClient'
import { Page } from '../interfaces/page'
import { PrisonerTransactionResponse } from '../interfaces/prisonerTransactionResponse'

export default class PrisonerFinanceService {
  constructor(private readonly prisonerFinanceApiClient: PrisonerFinanceApiClient) {}

  getAccountTransactionsByReference({
    accountReference,
    subAccountReference,
    page = '1',
    startDate,
    endDate,
    debit,
    credit,
  }: {
    accountReference: string
    subAccountReference?: string
    page: string
    startDate?: string
    endDate?: string
    debit?: string
    credit?: string
  }): Promise<Page<PrisonerTransactionResponse>> {
    return this.prisonerFinanceApiClient.getAccountTransactionsByReference({
      accountReference,
      subAccountReference,
      startDate,
      endDate,
      page,
      debit,
      credit,
    })
  }
}
