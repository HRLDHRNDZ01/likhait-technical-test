require 'rails_helper'

RSpec.describe Expense, type: :model do
  let(:category) { Category.create!(name: "Food") }

  it "is invalid with a future date" do
    expense = Expense.new(description: "Test", amount: 10, category: category, date: 1.day.from_now)
    expect(expense).not_to be_valid
    expect(expense.errors[:date]).to include("cannot be in the future")
  end

  it "is valid with today's date" do
    expense = Expense.new(description: "Test", amount: 10, category: category, date: Date.today)
    expect(expense).to be_valid
  end
end