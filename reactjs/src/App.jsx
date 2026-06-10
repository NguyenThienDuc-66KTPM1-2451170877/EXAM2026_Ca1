import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container-fluid bg-light">
        <div className="header text-white ">
            <h1>Quản lý danh sách sản phẩm</h1>
            <p>Giao diện nhập liệu và hiển thị danh sách sản phẩm một cách trực quan, rõ ràng.</p>
        </div>

        <div className="row">
            <div className="col-md-5 ">
                <div className="card">
                    <div className="card-header bg-white">
                        <h2>Thêm sản phẩm mới</h2>
                        <p>Nhập đầy đủ thông tin để thêm sản phẩm vào danh sách</p>
                    </div>
                    <form>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">Tên sản phẩm</label>
                                <input type="text" className="form-control" placeholder="Nhập tên sản phẩm"/>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Danh mục</label>
                                <select className="form-select">
                                    <option value="1">-- Chọn danh mục --</option>
                                    
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Giá</label>
                                <input type="text" className="form-control" placeholder="Nhập giá"/>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Trạng thái</label>
                                <select className="form-select">
                                    <option value="1">Còn hàng</option>
                                </select>
                            </div>
                            <div className="d-flex gap-2">
                                <button type="submit" className="btn btn-primary flex-fill">
                                    Thêm sản phẩm
                                </button>
                                <button type="reset" className="btn btn-light border">
                                    Làm mới form
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            <div className="col-md-7 ">
                <div className="card">
                    <div className="card-header bg-white">
                        <h2>Danh sách sản phẩm</h2>
                        <p>Danh sách sản phẩm mẫu được hiển thị từ dữ liệu hệ thống</p>
                    </div>
                    <div className="card-body">
                        <div className="table-responsive">
                        <table className="table alight-mode">
                            <thead className="table">
                                <tr>
                                    <th>STT</th>
                                    <th>TÊN SẢN PHẨM</th>
                                    <th>DANH MỤC</th>
                                    <th>GIÁ</th>
                                    <th>TRẠNG THÁI</th>
                                </tr>
                            </thead>
                            <tbody>

                            </tbody>
                        </table>
                        </div>
                    </div>
                </div>
            </div>       
        </div>
    </div> 

    </>
  )
}

export default App
