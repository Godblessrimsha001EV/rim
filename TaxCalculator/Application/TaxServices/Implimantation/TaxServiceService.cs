using Microsoft.EntityFrameworkCore;
using TaxCalculator.Application.TaxServices.Models;
using TaxCalculator.Domain.Entities;
using TaxCalculator.Persistence;

namespace TaxCalculator.Application.TaxServices.Implimantation;

public class TaxServiceService : ITaxServiceService
{
    private readonly ApplicationDbContext _context;

    public TaxServiceService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<TaxService> CreateAsync(CreateTaxService model)
    {
        var entity = new TaxService
        {
            Title = model.Title,
            Description = model.Description,
            Fee = model.Fee,
            DateAdded = DateTime.UtcNow,
            Status = true
        };

        _context.TaxServices.Add(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task<IEnumerable<ListTaxService>> GetAllAsync()
    {
        return await _context.TaxServices.Select(x=> new ListTaxService 
        {
            Id = x.Id,
            Title = x.Title,
            Fee = x.Fee,
            Status = x.Status
        }).ToListAsync();
    }

    public async Task<TaxService> GetByIdAsync(int id)
    {
        return await _context.TaxServices.FindAsync(id);
    }

    // UPDATE
    public async Task<bool> UpdateAsync(EditTaxService model)
    {
        var entity = await _context.TaxServices.FindAsync(model.Id);
        if (entity == null) return false;

        entity.Title = model.Title;
        entity.Fee = model.Fee;
        entity.Description = model.Description;
        entity.Status = model.Status;

        _context.Entry(entity).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var service = await _context.TaxServices.FindAsync(id);
        if (service == null) return false;

        _context.TaxServices.Remove(service);
        await _context.SaveChangesAsync();
        return true;
    }
}