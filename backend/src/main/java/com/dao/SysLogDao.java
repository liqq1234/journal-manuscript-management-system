package com.dao;

import com.entity.SysLogEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;
import org.apache.ibatis.annotations.Param;

/**
 * 系统日志
 */
public interface SysLogDao extends BaseMapper<SysLogEntity> {
	
}
