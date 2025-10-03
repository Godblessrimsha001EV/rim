namespace TaxCalculator.Application.TaxServices.Models;

public class ListTaxService
{
    public int Id { get; set; }

    public string Title { get; set; } = string.Empty;

    public decimal Fee { get; set; }

    public bool Status { get; set; }

}
