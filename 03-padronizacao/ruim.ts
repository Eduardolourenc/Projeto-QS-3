// Código de má qualidade - Padronização
import axios from 'axios';

function fetchUserData(id:number){
const url='https://api.example.com/users/'+id;
  return axios.get(url)
.then(response=>response.data)
    .catch(err=>console.log('erro'));
}

class product{
  public Id:number
  private name:string
  Public price: number

  constructor(id,name,price){
    this.Id=id
    this.name=name
    this.price=price
  }

  get_name(){
    return this.name
  }

  CHANGE_PRICE(newPrice){
    this.price=newPrice
  }
}

export default fetchUserData
