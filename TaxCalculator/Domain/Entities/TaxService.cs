namespace TaxCalculator.Domain.Entities;

public class TaxService
{
    public int Id { get; set; }

    public string Title { get; set; }

    public decimal Fee { get; set; }

    public string Description { get; set; }

    public bool Status { get; set; }

    public DateTime DateAdded { get; set; } = DateTime.UtcNow;
}