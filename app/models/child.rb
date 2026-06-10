class Child < ApplicationRecord
  belongs_to :user

  validates :name, presence: true
  validates :age, presence: true
end
