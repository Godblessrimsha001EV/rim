using TaxCalculator.Application.TaxServices.Models;
using TaxCalculator.Domain.Entities;

namespace TaxCalculator.Application.TaxServices;

public interface ITaxServiceService
{
    Task<TaxService> CreateAsync(CreateTaxService model);

    Task<IEnumerable<ListTaxService>> GetAllAsync();

    Task<TaxService> GetByIdAsync(int id);

    Task<bool> UpdateAsync(EditTaxService model);

    Task<bool> DeleteAsync(int id);
}
